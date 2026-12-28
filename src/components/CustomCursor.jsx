import { useEffect, useRef } from 'react'

function CustomCursor() {
    const cursorRef = useRef(null)

    useEffect(() => {
        const clickableSelector =
            'a, button, input, select, textarea, summary, label, [role="button"], [onclick], [tabindex]:not([tabindex="-1"])'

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
            cursorRef.current.classList.toggle(
                'custom-cursor--tile-hover',
                Boolean(event.target.closest('.intro-page__tile')),
            )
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
            <div className="custom-cursor__tile-label">click me!</div>
        </div>
    )
}

export default CustomCursor