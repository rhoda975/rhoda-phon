import { Component } from 'react'

/** Catches render errors in a subtree and shows `fallback` instead of a blank page. */
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('[ErrorBoundary]', error)
  }

  render() {
    return this.state.failed ? this.props.fallback ?? null : this.props.children
  }
}
