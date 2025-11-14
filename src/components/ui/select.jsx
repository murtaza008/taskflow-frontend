import * as React from "react"
import { cn } from "@/utils/cn"
import { ChevronDown } from "lucide-react"

const SelectContext = React.createContext({
  value: null,
  onValueChange: () => {},
  isOpen: false,
  setIsOpen: () => {},
  setDisplayValue: () => {},
  displayValue: "",
  valueMap: new Map(),
})

const Select = ({ value, onValueChange, children }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [displayValue, setDisplayValue] = React.useState("")
  const selectRef = React.useRef(null)
  const valueMapRef = React.useRef(new Map())

  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectRef.current && !selectRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  React.useEffect(() => {
    if (value && valueMapRef.current.has(value)) {
      setDisplayValue(valueMapRef.current.get(value))
    }
  }, [value])

  return (
    <SelectContext.Provider value={{ value, onValueChange, isOpen, setIsOpen, displayValue, setDisplayValue, valueMap: valueMapRef.current }}>
      <div className="relative" ref={selectRef}>
        {children}
      </div>
    </SelectContext.Provider>
  )
}

const SelectTrigger = React.forwardRef(({ className, children, ...props }, ref) => {
  const { isOpen, setIsOpen, displayValue } = React.useContext(SelectContext)
  return (
    <div
      ref={ref}
      className={cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
        className
      )}
      onClick={() => setIsOpen(!isOpen)}
      {...props}
    >
      <span>{displayValue || children}</span>
      <ChevronDown className={`h-4 w-4 opacity-50 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
    </div>
  )
})
SelectTrigger.displayName = "SelectTrigger"

const SelectValue = ({ placeholder }) => {
  const { displayValue } = React.useContext(SelectContext)
  return <span>{displayValue || placeholder}</span>
}

const SelectContent = React.forwardRef(({ className, children, ...props }, ref) => {
  const { isOpen, value, onValueChange, setIsOpen, setDisplayValue, valueMap } = React.useContext(SelectContext)

  const handleSelect = (val, label) => {
    onValueChange(val)
    setDisplayValue(label)
    valueMap.set(val, label)
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div
      ref={ref}
      className={cn(
        "absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md top-full mt-1 w-full",
        className
      )}
      {...props}
    >
      <div className="p-1">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            const childValue = child.props.value
            const childLabel = child.props.children
            if (childValue && childLabel) {
              valueMap.set(childValue, childLabel)
            }
            return React.cloneElement(child, {
              onSelect: handleSelect,
              selectedValue: value,
            })
          }
          return child
        })}
      </div>
    </div>
  )
})
SelectContent.displayName = "SelectContent"

const SelectItem = React.forwardRef(({ className, children, value: itemValue, onSelect, selectedValue, ...props }, ref) => {
  const isSelected = selectedValue === itemValue
  return (
    <div
      ref={ref}
      className={cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 px-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 hover:bg-accent hover:text-accent-foreground",
        isSelected && "bg-accent text-accent-foreground",
        className
      )}
      onClick={() => onSelect(itemValue, children)}
      {...props}
    >
      {children}
    </div>
  )
})
SelectItem.displayName = "SelectItem"

export { Select, SelectTrigger, SelectValue, SelectContent, SelectItem }
