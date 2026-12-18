import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import { TextAlign } from "@tiptap/extension-text-align";
import { FontSize } from "../extensions/FontSize";
import { FontFamily } from "../extensions/FontFamily";
import Highlight from "@tiptap/extension-highlight";


function CreateDepartment() {
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        //check departmentname  is empty? trim() remove the space
        if (!name.trim()) {
            setError("Department name is required");
            return;
        }

        const description = editor.getHTML();

        try {
            const response = await fetch(  //it send data to backend
                "http://localhost:5000/api/departments",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        name: name.trim(),
                        description: description,
                    }),
                }
            );
            //convert it in json data and check backend response 
            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to create department");
                return;
            }

            navigate("/departments");
        } catch (error) {
            console.error("Create department error:", error);
            setError("Something went wrong");
        }
    };
    const editor = useEditor({
        extensions: [
            StarterKit,
            TextStyle,
            Color,
            FontSize,
            FontFamily,
            Highlight,
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
        ],
        content: "",
    });

    return (
        <>

            <div className="department-form-container">
                <h2>Create Department</h2>


                <form className="department-form" onSubmit={handleSubmit}>
                    <label>Department Name</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter department name"
                    />
                    <label>Department Description</label>

                    <div className="department-description-editor">
                        <div className="editor-toolbar">
                            <button
                                type="button"
                                onClick={() => editor.chain().focus().toggleBold().run()}
                            >
                                B
                            </button>

                            <button
                                type="button"
                                onClick={() => editor.chain().focus().toggleItalic().run()}
                            >
                                I
                            </button>

                            <button
                                type="button"
                                onClick={() => editor.chain().focus().toggleUnderline().run()}
                            >
                                U
                            </button>

                            <button
                                type="button"
                                onClick={() => editor.chain().focus().setTextAlign("left").run()}
                            >
                                Left
                            </button>

                            <button
                                type="button"
                                onClick={() => editor.chain().focus().setTextAlign("center").run()}
                            >
                                Center
                            </button>

                            <button
                                type="button"
                                onClick={() => editor.chain().focus().setTextAlign("right").run()}
                            >
                                Right
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const color = prompt("Enter color (e.g. red or #ff0000):");

                                    if (color) {
                                        editor.chain().focus().setColor(color).run();
                                    }
                                }}
                            >
                                Color
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const color = prompt("Enter highlight color (e.g. yellow or #ffff00):");

                                    if (color) {
                                        editor.chain().focus().toggleHighlight({ color }).run();
                                    }
                                }}
                            >
                                Highlight
                            </button>
                            <button
                                type="button"
                                onClick={() => editor.chain().focus().toggleBulletList().run()}
                            >
                                •
                                •
                                •
                            </button>

                            <button
                                type="button"
                                onClick={() => editor.chain().focus().toggleOrderedList().run()}
                            >
                                1
                                2
                                3
                            </button>

                            {/* font size option */}
                            <select
                                onChange={(e) => {
                                    if (e.target.value) {
                                        editor
                                            .chain()
                                            .focus()
                                            .setFontSize(e.target.value)
                                            .run();
                                    }
                                }}
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Font Size
                                </option>
                                <option value="12px">12</option>
                                <option value="14px">14</option>
                                <option value="16px">16</option>
                                <option value="18px">18</option>
                                <option value="20px">20</option>
                                <option value="24px">24</option>
                                <option value="28px">28</option>
                                <option value="32px">32</option>
                            </select>

                            {/* tect type option  */}
                            <select
                                onChange={(e) => {
                                    if (e.target.value) {
                                        editor
                                            .chain()
                                            .focus()
                                            .setFontFamily(e.target.value)
                                            .run();
                                    }
                                }}
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Font
                                </option>
                                <option value="Arial">Arial</option>
                                <option value="Times New Roman">Times New Roman</option>
                                <option value="Georgia">Georgia</option>
                                <option value="Verdana">Verdana</option>
                                <option value="Courier New">Courier New</option>
                            </select>

                            {/*text formationg option like normal text, heading1, heading2, heading3 */}
                            <select
                                onChange={(e) => {
                                    const value = e.target.value;

                                    if (value === "paragraph") {
                                        editor.chain().focus().setParagraph().run();
                                    }

                                    if (value === "heading1") {
                                        editor.chain().focus().toggleHeading({ level: 1 }).run();
                                    }

                                    if (value === "heading2") {
                                        editor.chain().focus().toggleHeading({ level: 2 }).run();
                                    }

                                    if (value === "heading3") {
                                        editor.chain().focus().toggleHeading({ level: 3 }).run();
                                    }
                                }}
                                defaultValue="paragraph"
                            >
                                <option value="paragraph">Normal Text</option>
                                <option value="heading1">Heading 1</option>
                                <option value="heading2">Heading 2</option>
                                <option value="heading3">Heading 3</option>
                            </select>

                            {/* Do and undo for the editor */}

                            <button
                                type="button"
                                onClick={() => editor.chain().focus().undo().run()}
                            >
                                ↶ Undo
                            </button>

                            <button
                                type="button"
                                onClick={() => editor.chain().focus().redo().run()}
                            >
                                ↷ Redo
                            </button>
                        </div>

                        <EditorContent editor={editor} />
                    </div>

                    {error && (
                        <p className="department-error">
                            {error}
                        </p>
                    )}

                    <div className="department-form-buttons">
                        <button
                            type="submit"
                            className="create-department-btn"
                        >
                            Create Department
                        </button>

                        <button
                            type="button"
                            className="cancel-department-btn"
                            onClick={() => navigate("/departments")}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
};
export default CreateDepartment;