import React from 'react'

interface PhoneWrapperProps {
  children: React.ReactNode
}

export default function PhoneWrapper({ children }: PhoneWrapperProps) {
  return (
    <div className="phone-wrap">
      <div className="phone">{children}</div>
    </div>
  )
}
