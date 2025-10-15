"use client"

import React, { useEffect } from "react"

interface BaseModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  showCloseButton?: boolean
  closeOnOverlayClick?: boolean
  disableOverlayClick?: boolean
}

const ModalLayout: React.FC<BaseModalProps> = ({
  isOpen,
  onClose,
  children,
  closeOnOverlayClick = true,
  disableOverlayClick = false,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (closeOnOverlayClick && e.target === e.currentTarget && !disableOverlayClick) {
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-1000 flex items-center justify-center bg-black/35 backdrop-blur-sm"
      onClick={handleOverlayClick}
    >
      {children}
    </div>
  )
}

export { ModalLayout }
