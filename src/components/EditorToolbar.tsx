// no idea where to put type

export default function EditTool(){
    function handleBoldClick():void{
        alert("Making text bold!");
    }
    function handleItalicClick():void{
        alert("Making text Italic!");
    }
    function handleSaveClick():void{
        alert("Save the content!");
    }

    return (<div>
        <button onClick={handleBoldClick}>Bold Text</button> <br />
        <button onClick={handleItalicClick}>Italicize Text</button> <br />
        <button onClick={handleSaveClick}>Save Draft</button>
    </div>)
}