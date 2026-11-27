import Link from "next/link";

export default async function Phones() {
  const response = await fetch(
    "https://dummyjson.com/products/category/smartphones",
  );
  if (!response.ok) {
    return <div>error</div>;
  }
  const data = await response.json();
  const phoneList = data.products;
  console.log(phoneList);

  return (
    <div className="m-auto rounded-lg">
      <h1 className="text-2xl fond bold ">Phones</h1>
      <div className="grid grid-cols-4 gap-4 bg-slate-200 gap-5">
        {phoneList.map((phone, index) => {
          return (
            <Link
              href={`phones/${phone.id}`}
              key={index}
              className="bg-white rounded-lg m-5 p-2"
            >
              <img src={phone.thumbnail}></img>
              <h1>{phone.title}</h1>
              <h2 className="text-slate-400">${phone.price}</h2>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
