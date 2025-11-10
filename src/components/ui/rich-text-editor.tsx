"use client"

import "react-quill/dist/quill.snow.css"
import dynamic from "next/dynamic"
import { useMemo } from "react"

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(
  () => {
      // Import Quill and register the necessary modules
      const Quill = require("quill")
      const Clipboard = Quill.import("modules/clipboard")
      const Delta = Quill.import("delta")

      // Custom clipboard to handle plain text pasting better
      class PlainTextClipboard extends Clipboard {
        onPaste(e: ClipboardEvent) {
          if (e.clipboardData && e.clipboardData.getData) {
            const text = e.clipboardData.getData('text/plain');
            const delta = new Delta().insert(text);
            this.quill.updateContents(delta, 'silent');
            this.quill.setSelection(this.quill.getSelection().index + text.length, 0, 'silent');
            this.quill.scroll.checkScroll();
            e.preventDefault();
            return;
          }
          super.onPaste(e);
        }
      }
      Quill.register("modules/clipboard", PlainTextClipboard, true)

      return import("react-quill")
    },
  { ssr: false }
)

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
}

export function RichTextEditor({ value, onChange }: RichTextEditorProps) {
  const modules = useMemo(() => ({
    toolbar: [
      [{ 'header': [1, 2, 3, 4, 5, 6, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      [{ 'script': 'sub' }, { 'script': 'super' }],
      [{ 'indent': '-1' }, { 'indent': '+1' }],
      [{ 'direction': 'rtl' }],
      [{ 'color': [] }, { 'background': [] }],
      [{ 'align': [] }],
      ['link', 'image', 'video'],
      ['clean']
    ],
    clipboard: {
        matchVisual: false,
    }
  }), [])

  return (
    <div className="bg-background">
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={modules}
        className="[&_.ql-editor]:min-h-[200px]"
      />
    </div>
  )
}
