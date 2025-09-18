export default function Post({post}){
console.log(post);
   const {title,body}=post
    return(
        <div className="cards">
            <h2>title:{title}</h2>
            <p>body{body}</p>
        </div>
    )
}
