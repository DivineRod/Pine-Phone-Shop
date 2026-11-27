import Link from "next/link";

export default async function phone({ params }) {
  const par = await params;
  const id = par.id;
  const response = await fetch("https://dummyjson.com/products/" + id);
  const data = await response.json();
  return (
    <div className="m-auto ">
      <Link href="/">Back To Home Page</Link>
      <div className="flex justify-between bg-slate-200 rounded-xl p-10">
        <div>
          <img src={data.thumbnail}></img>
        </div>
        <div>
          <p className="text-2xl">{data.brand}</p>
          <p className="text-1xl">{data.title}</p>
          <p className="text-yellow-600">{data.rating}</p>
          <p className="w-70">{data.description}</p>
          <p>${data.price}</p>
        </div>
      </div>
    </div>
  );
}
