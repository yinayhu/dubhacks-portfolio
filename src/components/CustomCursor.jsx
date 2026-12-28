import { useEffect, useRef } from 'react'

function CustomCursor() {
    const cursorRef = useRef(null)
    const labelRef = useRef(null)

    useEffect(() => {
        const clickableSelector =
            'a, button, input, select, textarea, summary, label, [role="button"], [onclick], [tabindex]:not([tabindex="-1"])'
        const brightRedProbe = document.createElement('span')
        brightRedProbe.style.color = 'var(--bright-red)'
        document.body.appendChild(brightRedProbe)
        const brightRedColor = window.getComputedStyle(brightRedProbe).color
        brightRedProbe.remove()

        const isBrightRedElement = (target) => {
            let current = target

            while (current instanceof Element) {
                const styles = window.getComputedStyle(current)
                if (
                    styles.backgroundColor === brightRedColor ||
                    styles.color === brightRedColor
                ) {
                    return true
                }
                current = current.parentElement
            }

            return false
        }

        const matchesPointerRule = (element) => {
            if (element.style?.cursor === 'pointer') return true

            const inspectRules = (rules) => {
                for (const rule of rules) {
                    if (rule.cssRules) {
                        if (inspectRules(rule.cssRules)) return true
                        continue
                    }

                    if (
                        rule.selectorText &&
                        rule.style?.cursor === 'pointer'
                    ) {
                        try {
                            if (element.matches(rule.selectorText)) return true
                        } catch {
                            // Ignore invalid or unsupported selectors.
                        }
                    }
                }
                return false
            }

            for (const sheet of document.styleSheets) {
                try {
                    if (inspectRules(sheet.cssRules)) return true
                } catch {
                    // Ignore stylesheets that cannot be inspected.
                }
            }

            return false
        }

        const hasReactClickHandler = (element) => {
            const reactPropsKey = Object.keys(element).find((key) =>
                key.startsWith('__reactProps$'),
            )

            if (!reactPropsKey) return false

            const props = element[reactPropsKey]
            return Boolean(
                props &&
                (props.onClick || props.onPointerUp || props.onPointerDown ||
                    props.onMouseUp || props.onMouseDown),
            )
        }

        const isClickable = (element) => {
            let current = element

            while (current instanceof Element && current !== document.documentElement) {
                if (
                    current.matches(clickableSelector) ||
                    hasReactClickHandler(current) ||
                    matchesPointerRule(current)
                ) {
                    return true
                }
                current = current.parentElement
            }

            return false
        }

        const moveCursor = (event) => {
            if (!cursorRef.current || !(event.target instanceof Element)) return

            cursorRef.current.style.transform =
                `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
            cursorRef.current.style.opacity = '1'
            const isTileHover = Boolean(event.target.closest('.intro-page__tile'))
            const isProjectHover = Boolean(event.target.closest('.project-card'))
            cursorRef.current.classList.toggle(
                'custom-cursor--on-bright-red',
                isBrightRedElement(event.target),
            )
            cursorRef.current.classList.toggle('custom-cursor--tile-hover', isTileHover)
            cursorRef.current.classList.toggle('custom-cursor--project-hover', isProjectHover)
            if (labelRef.current) {
                labelRef.current.textContent = isTileHover
                    ? 'click me!'
                    : isProjectHover
                        ? 'view case study'
                        : ''
            }
            cursorRef.current.classList.toggle(
                'custom-cursor--clickable',
                isClickable(event.target),
            )
        }

        const hideCursor = () => {
            if (cursorRef.current) {
                cursorRef.current.style.opacity = '0'
                cursorRef.current.classList.remove('custom-cursor--pressed')
                cursorRef.current.classList.remove('custom-cursor--tile-hover')
                cursorRef.current.classList.remove('custom-cursor--project-hover')
                cursorRef.current.classList.remove('custom-cursor--on-bright-red')
            }
        }

        const pressCursor = () => {
            if (cursorRef.current) {
                cursorRef.current.classList.add('custom-cursor--pressed')
            }
        }

        const releaseCursor = () => {
            if (cursorRef.current) {
                cursorRef.current.classList.remove('custom-cursor--pressed')
            }
        }

        window.addEventListener('pointermove', moveCursor)
        window.addEventListener('pointerdown', pressCursor)
        window.addEventListener('pointerup', releaseCursor)
        window.addEventListener('pointercancel', releaseCursor)
        document.documentElement.addEventListener('pointerleave', hideCursor)
        return () => {
            window.removeEventListener('pointermove', moveCursor)
            window.removeEventListener('pointerdown', pressCursor)
            window.removeEventListener('pointerup', releaseCursor)
            window.removeEventListener('pointercancel', releaseCursor)
            document.documentElement.removeEventListener('pointerleave', hideCursor)
        }
    }, [])

    return (
        <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
            <div className="custom-cursor__circle" />
            <div ref={labelRef} className="custom-cursor__tile-label" />
        </div>
    )
}

export default CustomCursor