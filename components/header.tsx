import Link from "next/link";

export default function Header() {
  return (
    <>
      <div
        className="border-black/10 border-b flex items-center justify-between 
        px-5 h-[40px]"
      >
        <div>LOGO</div>
        <ul className=" flex items-center gap-3">
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            {" "}
            <Link href="/">Home</Link>
          </li>
          <li>
            {" "}
            <Link href="/contact">contact</Link>
          </li>
        </ul>
      </div>
    </>
  );
}
