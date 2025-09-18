export default function Friend ({friend}){
    console.log(friend);
    const {name,email,phone,company,address}=friend
    return (
        <div className="cards">
           <h2>name:{name}</h2>
           <p>email:{email}</p>
           <p>phone:{phone}</p>
         <p>company : {company.name}</p>
         <p>company bs: {company["bs"]}</p>
         <p>address : {address.street}</p>
         <p>address-geo: {address.geo.lat}</p>
         <p>address-geo-lng : {address["geo"]["lng"]}</p>
        </div>
    )
}