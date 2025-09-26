import Link from "next/link";

export default async function Home({searchParams}: {searchParams: Promise<{filter: string}>}) {

  const params = await searchParams;

  const data = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1`)
    .then(res => res.json())

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold mb-0">Golden Geese are here to help</h1>
        <div className="text-xs font-gray-500">
          <p>
            *helping with color accessibility
          </p>
        </div>
        <div className="mt-4 flex flex-row gap-4">
          <form>
            <input className="border border-gray-200 rounded-lg p-2" type="text" name="filter"placeholder="Lunch Criteria" />
            <button type="submit"className="border border-gray-200 rounded-lg p-2">Optimize Color</button>
          </form>
        </div>
        <div className="flex flex-row gap-12 flex-wrap">
          {data?.map((person: any) => (
            <div className="mt-16 p-4 border border-gray-200 rounded-lg" key={person.id}>
              <h2>{person.name}</h2>
              <p><i>{person.role}</i></p>
              <div className="mt-4">
                <h3 className="font-bold">Topics</h3>
                {person.topics.map((topic: any) => (
                  <div key={topic.name} className="flex flex-row gap-4 justify-between">
                    <p>{topic.name}</p>
                    <p>{topic.rating}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <h3 className="font-bold">Foods</h3>
                {person.foods.map((food: any) => (
                  <div key={food.name} className="flex flex-row gap-4 justify-between">
                    <p>{food.name}</p>
                    <p>{food.rating}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <Link href="https://www.bing.com/images/search?view=detailV2&ccid=Yj9U3pKR&id=07992639D951EDD90D282C7DB03AF4AF55CF77E8&thid=OIP.Yj9U3pKRPbyzb8DCj2R4DgHaFc&mediaurl=https%3A%2F%2Fwww.publicdomainpictures.net%2Fpictures%2F220000%2Fvelka%2Fgeese-1494901632CvY.jpg&cdnurl=https%3A%2F%2Fth.bing.com%2Fth%2Fid%2FR.623f54de92913dbcb36fc0c28f64780e%3Frik%3D6HfPVa%252f0OrB9LA%26pid%3DImgRaw%26r%3D0&exph=1412&expw=1920&q=picture+of+geese&FORM=IRPRST&ck=02E21A5344FC0D746D99535DFFB781C9&selectedIndex=3&itb=0&adlt=STRICT&cw=1721&ch=859&ajaxhist=0&ajaxserp=0">Geese</Link>
      </footer>
    </div>
  );
}
