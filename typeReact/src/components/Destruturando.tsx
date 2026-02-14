


interface Props {
    title: string;
    content: string;
    commentQty: number
    tags: string[]

    //8 - ENUM
   
 


const Destruturando = ({title, content,commentQty, tags}: Props) => {
  return (
    <div>
        <h2>{title}</h2>
        <p>{content}</p>
        <p>Quantidade de comentarios: {commentQty}</p>
        <div>
            {tags.map((tag, index) => (
                <span key={index}>{tag}</span>
            ))}
        </div>
      
    </div>
  )
}

export default Destruturando