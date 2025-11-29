import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="container">
      <div className="grid grid-cols-7 gap-2">
        <div className="col-span-4">
          <h3 className="text-[20px] text-left font-medium leading-[100%] tracking-[-0.03em] text-black">
            Dashboard
          </h3>
        </div>
        <div className="col-span-2"></div>
        <div className="col-span-1 text-right">Button</div>
      </div>
      <div className="grid lg:grid-cols-3 gap-4 my-6">
        <Link href="/graph" className="rounded-[7px] shadow p-4">
          box-1
        </Link>
        <div>box-2</div>
        <div>box-3</div>
      </div>
    </div>
  );
}
