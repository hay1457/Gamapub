import React from 'react';

const Label = React.forwardRef<
  HTMLLabelElement,
  // FIX: Changed React.HTMLAttributes to React.LabelHTMLAttributes to support htmlFor prop.
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}
    {...props}
  />
));
Label.displayName = "Label";

export { Label };
