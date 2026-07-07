import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import { useState, forwardRef, useImperativeHandle } from 'react';

import './MarkdownEditor.styles.scss';

const MarkdownEditor = forwardRef((props, ref) => {
  const [linkUrl, setLinkUrl] = useState('');
  const [showLinkModal, setShowLinkModal] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Link.configure({
        openOnClick: false,
      }),
    ],
    content: '<p></p>',
    onUpdate: ({ editor }) => {
      if (props.onChange) {
        props.onChange(editor.getHTML());
      }
    },
  });

  useImperativeHandle(ref, () => ({
    cleanEditorState() {
      editor?.commands.setContent('<p></p>');
    },
  }));

  const insertLink = () => {
    if (linkUrl && editor) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: linkUrl }).run();
      setShowLinkModal(false);
      setLinkUrl('');
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <div className='rich-text-editor-root'>
      <div className='rich-text-editor-toolbar'>
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`button-format ${editor.isActive('bold') ? 'is-active' : ''}`}
          title='Bold'
        >
          Bold
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`button-format ${editor.isActive('italic') ? 'is-active' : ''}`}
          title='Italic'
        >
          Italic
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`button-format ${editor.isActive('underline') ? 'is-active' : ''}`}
          title='Underline'
        >
          Underline
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`button-format ${editor.isActive('bulletList') ? 'is-active' : ''}`}
          title='UL'
        >
          UL
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`button-format ${editor.isActive('orderedList') ? 'is-active' : ''}`}
          title='OL'
        >
          OL
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`button-format ${editor.isActive('blockquote') ? 'is-active' : ''}`}
          title='Blockquote'
        >
          Blockquote
        </button>
        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={`button-format code-block ${editor.isActive('codeBlock') ? 'is-active' : ''}`}
          title='Code Block'
        >
          Code Block
        </button>
        <button
          onClick={() => setShowLinkModal(true)}
          className={`button-format ${editor.isActive('link') ? 'is-active' : ''}`}
          title='Link'
        >
          Link
        </button>
      </div>
      <EditorContent editor={editor} className='rich-text-editor-editor' />
      {showLinkModal && (
        <div className='link-modal'>
          <input
            type='text'
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            placeholder='Enter URL'
            className='link-input'
            autoFocus
          />
          <button onClick={insertLink} className='link-button'>
            Insert
          </button>
          <button onClick={() => setShowLinkModal(false)} className='link-button cancel'>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
});

export default MarkdownEditor;