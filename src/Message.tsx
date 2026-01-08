interface Props{
    text: string;
    onSelect: (value : string) => void;
}

function Message({text , onSelect} : Props){
    return <p onClick={() => onSelect(text)}> {text} </p>

}

export default Message;