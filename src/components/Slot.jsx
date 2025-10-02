import { Children, cloneElement, isValidElement } from 'react'

export function Slot({ children, ...props }) {
  if (Children.count(children) > 1) {
    throw new Error('Slot expects exactly one child')
  }

  if (isValidElement(children)) {
    return cloneElement(children, {
      ...props,
      ...children.props,
      className: [props.className, children.props.className].filter(Boolean).join(' ')
    })
  }

  return null
}