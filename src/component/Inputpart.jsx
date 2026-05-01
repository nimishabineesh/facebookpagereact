export default function Inputpart({username,password,setName,setPassword,userlogin,message}) {

  return (
    <div className="flex flex-col h-screen justify-center items-center">

      <input type="text" placeholder="Username / Phone / Email" value={username}
        onChange={(event) => setName(event.target.value)} className="border m-2 border-blue-950 bg-amber-50 rounded-md p-2 w-2xs"/>

      <input type="password" placeholder="Password" value={password} onChange={(event) => setPassword(event.target.value)}
        className="border m-2 border-blue-950 bg-amber-50 rounded-md p-2 w-2xs"/>
        
      <div className="flex flex-col">
        <button onClick={userlogin} className="text-amber-50 rounded-md bg-blue-900 p-2 m-5 w-2xs">LOGIN</button>
        <p className=" flex justify-center items-center text-xl">forgot password?</p>
        <p className="flex justify-center items-center">------------------or-------------------</p>
        <button className="border rounded-md text-amber-50 bg-emerald-700 p-2 m-5">CREATE NEW ACCOUNT</button>
      </div>
      <p className="text-red-600 font-bold">{message}</p>
    </div>
  );
}