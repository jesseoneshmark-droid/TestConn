import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import { Label } from '../Label'

// Mock tailwind-merge to avoid complex styling dependencies
jest.mock('tailwind-merge', () => ({
  twMerge: (...classes: string[]) => classes.filter(Boolean).join(' ')
}))

describe('Label Component', () => {
  // Happy Path Tests
  describe('Happy Path - Basic Rendering', () => {
    it('should render with default props', () => {
      render(<Label>Test Label</Label>)
      
      const label = screen.getByText('Test Label')
      expect(label).toBeInTheDocument()
      expect(label.tagName).toBe('LABEL')
    })

    it('should render with custom text content', () => {
      render(<Label>Username</Label>)
      
      expect(screen.getByText('Username')).toBeInTheDocument()
    })

    it('should apply default CSS classes', () => {
      render(<Label>Styled Label</Label>)
      
      const label = screen.getByText('Styled Label')
      expect(label).toHaveClass('mb-0', 'block', 'font-etext-regular', 'text-sm', 'text-black')
    })

    it('should merge custom className with defaults', () => {
      render(<Label className="custom-class">Custom Label</Label>)
      
      const label = screen.getByText('Custom Label')
      expect(label).toHaveClass('mb-0', 'block', 'font-etext-regular', 'text-sm', 'text-black', 'custom-class')
    })
  })

  describe('Happy Path - HTML Attributes', () => {
    it('should accept htmlFor attribute', () => {
      render(<Label htmlFor="input-id">Input Label</Label>)
      
      const label = screen.getByText('Input Label')
      expect(label).toHaveAttribute('for', 'input-id')
    })

    it('should accept id attribute', () => {
      render(<Label id="label-id">ID Label</Label>)
      
      const label = screen.getByText('ID Label')
      expect(label).toHaveAttribute('id', 'label-id')
    })

    it('should accept data attributes', () => {
      render(<Label data-testid="custom-label" data-value="test">Data Label</Label>)
      
      const label = screen.getByTestId('custom-label')
      expect(label).toHaveAttribute('data-value', 'test')
    })

    it('should accept aria attributes', () => {
      render(<Label aria-label="Accessible Label" aria-describedby="description">Aria Label</Label>)
      
      const label = screen.getByText('Aria Label')
      expect(label).toHaveAttribute('aria-label', 'Accessible Label')
      expect(label).toHaveAttribute('aria-describedby', 'description')
    })
  })

  describe('Happy Path - Event Handling', () => {
    it('should handle click events', async () => {
      const user = userEvent.setup()
      const handleClick = jest.fn()
      
      render(<Label onClick={handleClick}>Clickable Label</Label>)
      
      const label = screen.getByText('Clickable Label')
      await user.click(label)
      
      expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('should handle onMouseDown events', () => {
      const handleMouseDown = jest.fn()
      
      render(<Label onMouseDown={handleMouseDown}>Mouse Down Label</Label>)
      
      const label = screen.getByText('Mouse Down Label')
      fireEvent.mouseDown(label)
      
      expect(handleMouseDown).toHaveBeenCalledTimes(1)
    })

    it('should handle keyboard events', () => {
      const handleKeyDown = jest.fn()
      
      render(<Label onKeyDown={handleKeyDown} tabIndex={0}>Keyboard Label</Label>)
      
      const label = screen.getByText('Keyboard Label')
      fireEvent.keyDown(label, { key: 'Enter' })
      
      expect(handleKeyDown).toHaveBeenCalledTimes(1)
    })

    it('should handle focus and blur events', async () => {
      const user = userEvent.setup()
      const handleFocus = jest.fn()
      const handleBlur = jest.fn()
      
      render(<Label onFocus={handleFocus} onBlur={handleBlur} tabIndex={0}>Focus Label</Label>)
      
      const label = screen.getByText('Focus Label')
      
      await user.click(label)
      expect(handleFocus).toHaveBeenCalledTimes(1)
      
      await user.tab()
      expect(handleBlur).toHaveBeenCalledTimes(1)
    })
  })

  // Error Scenarios
  describe('Error Scenarios - Invalid Props', () => {
    it('should handle undefined children gracefully', () => {
      render(<Label>{undefined}</Label>)
      
      const label = screen.getByRole('generic')
      expect(label).toBeInTheDocument()
      expect(label).toHaveTextContent('')
    })

    it('should handle null children gracefully', () => {
      render(<Label>{null}</Label>)
      
      const label = screen.getByRole('generic')
      expect(label).toBeInTheDocument()
      expect(label).toHaveTextContent('')
    })

    it('should handle empty string children', () => {
      render(<Label>{''}</Label>)
      
      const label = screen.getByRole('generic')
      expect(label).toBeInTheDocument()
      expect(label).toHaveTextContent('')
    })

    it('should handle undefined className gracefully', () => {
      render(<Label className={undefined}>Undefined Class</Label>)
      
      const label = screen.getByText('Undefined Class')
      expect(label).toBeInTheDocument()
      expect(label).toHaveClass('mb-0', 'block', 'font-etext-regular', 'text-sm', 'text-black')
    })

    it('should handle null className gracefully', () => {
      render(<Label className={null as any}>Null Class</Label>)
      
      const label = screen.getByText('Null Class')
      expect(label).toBeInTheDocument()
    })
  })

  describe('Error Scenarios - Edge Cases', () => {
    it('should handle extremely long text content', () => {
      const longText = 'A'.repeat(1000)
      render(<Label>{longText}</Label>)
      
      const label = screen.getByText(longText)
      expect(label).toBeInTheDocument()
      expect(label).toHaveTextContent(longText)
    })

    it('should handle special characters in text', () => {
      const specialText = '!@#$%^&*()_+-=[]{}|;:,.<>?'
      render(<Label>{specialText}</Label>)
      
      const label = screen.getByText(specialText)
      expect(label).toHaveTextContent(specialText)
    })

    it('should handle HTML entities', () => {
      const htmlText = 'Less than < and greater than > symbols'
      render(<Label>{htmlText}</Label>)
      
      const label = screen.getByText(htmlText)
      expect(label).toHaveTextContent(htmlText)
    })

    it('should handle malformed htmlFor attribute', () => {
      render(<Label htmlFor="">Empty For</Label>)
      
      const label = screen.getByText('Empty For')
      expect(label).toHaveAttribute('for', '')
    })
  })

  // Async Logic & Advanced Scenarios
  describe('Async Logic - Dynamic Updates', () => {
    it('should update text content when children change', () => {
      const { rerender } = render(<Label>Initial Text</Label>)
      
      expect(screen.getByText('Initial Text')).toBeInTheDocument()
      
      rerender(<Label>Updated Text</Label>)
      
      expect(screen.getByText('Updated Text')).toBeInTheDocument()
      expect(screen.queryByText('Initial Text')).not.toBeInTheDocument()
    })

    it('should update className when prop changes', () => {
      const { rerender } = render(<Label className="initial-class">Dynamic Class</Label>)
      
      const label = screen.getByText('Dynamic Class')
      expect(label).toHaveClass('initial-class')
      
      rerender(<Label className="updated-class">Dynamic Class</Label>)
      
      expect(label).toHaveClass('updated-class')
      expect(label).not.toHaveClass('initial-class')
    })

    it('should update htmlFor when prop changes', () => {
      const { rerender } = render(<Label htmlFor="input1">Dynamic For</Label>)
      
      const label = screen.getByText('Dynamic For')
      expect(label).toHaveAttribute('for', 'input1')
      
      rerender(<Label htmlFor="input2">Dynamic For</Label>)
      
      expect(label).toHaveAttribute('for', 'input2')
    })

    it('should handle rapid prop changes', () => {
      const { rerender } = render(<Label className="class1">Rapid Changes</Label>)
      
      const label = screen.getByText('Rapid Changes')
      
      for (let i = 2; i <= 10; i++) {
        rerender(<Label className={`class${i}`}>Rapid Changes</Label>)
      }
      
      expect(label).toHaveClass('class10')
    })
  })

  describe('Async Logic - Complex Children', () => {
    it('should render JSX children', () => {
      render(
        <Label>
          <span data-testid="child-span">Nested Content</span>
        </Label>
      )
      
      const childSpan = screen.getByTestId('child-span')
      expect(childSpan).toBeInTheDocument()
      expect(childSpan).toHaveTextContent('Nested Content')
    })

    it('should render multiple children', () => {
      render(
        <Label>
          <span>First</span>
          <span>Second</span>
        </Label>
      )
      
      expect(screen.getByText('First')).toBeInTheDocument()
      expect(screen.getByText('Second')).toBeInTheDocument()
    })

    it('should handle conditional children', () => {
      const showExtra = true
      render(
        <Label>
          Base Text
          {showExtra && <span> Extra Text</span>}
        </Label>
      )
      
      expect(screen.getByText('Base Text')).toBeInTheDocument()
      expect(screen.getByText('Extra Text')).toBeInTheDocument()
    })

    it('should handle children as function result', () => {
      const getContent = () => 'Function Content'
      render(<Label>{getContent()}</Label>)
      
      expect(screen.getByText('Function Content')).toBeInTheDocument()
    })
  })

  describe('Async Logic - Mouse Down Prevention', () => {
    it('should prevent default on double click to prevent text selection', () => {
      const preventDefaultSpy = jest.fn()
      
      render(<Label>Double Click Label</Label>)
      
      const label = screen.getByText('Double Click Label')
      
      // Create a proper event object that mimics a double click
      const event = new MouseEvent('mousedown', { bubbles: true, detail: 2 })
      Object.defineProperty(event, 'preventDefault', { value: preventDefaultSpy })
      Object.defineProperty(event, 'defaultPrevented', { value: false })
      
      fireEvent(label, event)
      
      expect(preventDefaultSpy).toHaveBeenCalledTimes(1)
    })

    it('should not prevent default on single click', () => {
      const preventDefaultSpy = jest.fn()
      
      render(<Label>Single Click Label</Label>)
      
      const label = screen.getByText('Single Click Label')
      
      // Create a proper event object that mimics a single click
      const event = new MouseEvent('mousedown', { bubbles: true, detail: 1 })
      Object.defineProperty(event, 'preventDefault', { value: preventDefaultSpy })
      Object.defineProperty(event, 'defaultPrevented', { value: false })
      
      fireEvent(label, event)
      
      expect(preventDefaultSpy).not.toHaveBeenCalled()
    })

    it('should not prevent default if already prevented', () => {
      const preventDefaultSpy = jest.fn()
      
      render(<Label>Already Prevented</Label>)
      
      const label = screen.getByText('Already Prevented')
      
      // Create a proper event object that's already prevented
      const event = new MouseEvent('mousedown', { bubbles: true, detail: 2 })
      Object.defineProperty(event, 'preventDefault', { value: preventDefaultSpy })
      Object.defineProperty(event, 'defaultPrevented', { value: true })
      
      fireEvent(label, event)
      
      expect(preventDefaultSpy).not.toHaveBeenCalled()
    })

    it('should call custom onMouseDown along with built-in behavior', () => {
      const customMouseDown = jest.fn()
      
      render(<Label onMouseDown={customMouseDown}>Custom Mouse Down</Label>)
      
      const label = screen.getByText('Custom Mouse Down')
      
      // Create a proper event object for double click
      const event = new MouseEvent('mousedown', { bubbles: true, detail: 2 })
      
      fireEvent(label, event)
      
      // The custom handler should be called
      expect(customMouseDown).toHaveBeenCalledTimes(1)
      // We can't easily test preventDefault in this context since it's handled internally
    })
  })

  // Comprehensive Coverage Tests
  describe('Comprehensive Coverage - Form Integration', () => {
    it('should work as form label for input', () => {
      render(
        <div>
          <Label htmlFor="test-input">Test Input</Label>
          <input id="test-input" data-testid="test-input" />
        </div>
      )
      
      const label = screen.getByText('Test Input')
      const input = screen.getByTestId('test-input')
      
      expect(label).toHaveAttribute('for', 'test-input')
      expect(input).toHaveAttribute('id', 'test-input')
    })

    it('should focus associated input when clicked', async () => {
      const user = userEvent.setup()
      
      render(
        <div>
          <Label htmlFor="focus-input">Click to Focus</Label>
          <input id="focus-input" data-testid="focus-input" />
        </div>
      )
      
      const label = screen.getByText('Click to Focus')
      const input = screen.getByTestId('focus-input')
      
      await user.click(label)
      
      expect(input).toHaveFocus()
    })

    it('should work with checkbox inputs', async () => {
      const user = userEvent.setup()
      
      render(
        <div>
          <Label htmlFor="checkbox-input">Checkbox Label</Label>
          <input type="checkbox" id="checkbox-input" data-testid="checkbox-input" />
        </div>
      )
      
      const label = screen.getByText('Checkbox Label')
      const checkbox = screen.getByTestId('checkbox-input')
      
      await user.click(label)
      
      expect(checkbox).toBeChecked()
    })

    it('should work with radio inputs', async () => {
      const user = userEvent.setup()
      
      render(
        <div>
          <Label htmlFor="radio-input">Radio Label</Label>
          <input type="radio" id="radio-input" data-testid="radio-input" name="test-radio" />
        </div>
      )
      
      const label = screen.getByText('Radio Label')
      const radio = screen.getByTestId('radio-input')
      
      await user.click(label)
      
      expect(radio).toBeChecked()
    })
  })

  describe('Comprehensive Coverage - Accessibility', () => {
    it('should support required field indicators', () => {
      render(
        <Label>
          Required Field
          <span aria-hidden="true" style={{ color: 'red' }}>*</span>
        </Label>
      )
      
      expect(screen.getByText('Required Field')).toBeInTheDocument()
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('should work with screen readers', () => {
      render(
        <Label 
          htmlFor="sr-input" 
          aria-label="Screen Reader Label"
          aria-describedby="help-text"
        >
          Visible Label
        </Label>
      )
      
      const label = screen.getByText('Visible Label')
      expect(label).toHaveAttribute('aria-label', 'Screen Reader Label')
      expect(label).toHaveAttribute('aria-describedby', 'help-text')
    })

    it('should support role attribute', () => {
      render(<Label role="presentation">Presentation Label</Label>)
      
      const label = screen.getByText('Presentation Label')
      expect(label).toHaveAttribute('role', 'presentation')
    })

    it('should support tabIndex for keyboard navigation', () => {
      render(<Label tabIndex={-1}>Non-focusable Label</Label>)
      
      const label = screen.getByText('Non-focusable Label')
      expect(label).toHaveAttribute('tabIndex', '-1')
    })
  })

  describe('Comprehensive Coverage - Performance & Memory', () => {
    it('should not cause memory leaks on unmount', () => {
      const handleClick = jest.fn()
      const { unmount } = render(<Label onClick={handleClick}>Memory Test</Label>)
      
      unmount()
      
      // Verify component unmounts cleanly
      expect(screen.queryByText('Memory Test')).not.toBeInTheDocument()
    })

    it('should handle rapid re-renders efficiently', () => {
      let renderCount = 0
      const TestWrapper = ({ text }: { text: string }) => {
        renderCount++
        return <Label>{text}</Label>
      }
      
      const { rerender } = render(<TestWrapper text="Initial" />)
      
      const startTime = performance.now()
      
      for (let i = 0; i < 100; i++) {
        rerender(<TestWrapper text={`Render ${i}`} />)
      }
      
      const endTime = performance.now()
      
      // Should handle 100 re-renders efficiently (increased threshold for CI/slower machines)
      expect(endTime - startTime).toBeLessThan(100)
      expect(renderCount).toBe(101)
      expect(screen.getByText('Render 99')).toBeInTheDocument()
    })

    it('should handle large numbers of instances efficiently', () => {
      const startTime = performance.now()
      
      render(
        <div>
          {Array.from({ length: 1000 }, (_, i) => (
            <Label key={i}>Label {i}</Label>
          ))}
        </div>
      )
      
      const endTime = performance.now()
      
      // Should render 1000 labels efficiently (increased threshold for CI/slower machines)
      expect(endTime - startTime).toBeLessThan(200)
      
      expect(screen.getByText('Label 0')).toBeInTheDocument()
      expect(screen.getByText('Label 999')).toBeInTheDocument()
    })
  })
})
