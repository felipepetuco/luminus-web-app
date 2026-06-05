import React from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

export default function RichTextEditor({ content, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
    ],
    content: content || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div className="rich-text-editor" style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
      <div style={{ background: 'var(--bg-secondary)', padding: '0.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem' }}>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          style={{ fontWeight: 'bold', padding: '0.2rem 0.5rem', background: editor.isActive('bold') ? 'var(--accent-primary)' : 'transparent', color: editor.isActive('bold') ? '#fff' : 'var(--text-primary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          B
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          style={{ fontStyle: 'italic', padding: '0.2rem 0.5rem', background: editor.isActive('italic') ? 'var(--accent-primary)' : 'transparent', color: editor.isActive('italic') ? '#fff' : 'var(--text-primary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          I
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          style={{ padding: '0.2rem 0.5rem', background: editor.isActive('heading', { level: 2 }) ? 'var(--accent-primary)' : 'transparent', color: editor.isActive('heading', { level: 2 }) ? '#fff' : 'var(--text-primary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          H2
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          style={{ padding: '0.2rem 0.5rem', background: editor.isActive('bulletList') ? 'var(--accent-primary)' : 'transparent', color: editor.isActive('bulletList') ? '#fff' : 'var(--text-primary)', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Lista
        </button>
      </div>
      <div style={{ padding: '1rem', minHeight: '150px', background: 'var(--bg-primary)' }}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
