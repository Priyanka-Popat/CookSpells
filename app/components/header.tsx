import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, Form } from "react-router-dom";

export function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#" },
    { name: "Recipes", href: "#" },
    { name: "Spells", href: "#" },
    { name: "Library", href: "#" },
    { name: "About", href: "#" },
  ];
  return (
    // <main className="flex items-center justify-center pt-16 pb-4">
    //   <div className="flex-1 flex flex-col items-center gap-16 min-h-0">
    //     <header className="flex flex-col items-center gap-9">
    //       <div className="w-[500px] max-w-[100vw] p-4">
    //         <img
    //           src={logoLight}
    //           alt="React Router"
    //           className="block w-full dark:hidden"
    //         />
    //         <img
    //           src={logoDark}
    //           alt="React Router"
    //           className="hidden w-full dark:block"
    //         />
    //       </div>
    //     </header>
    //     <div className="max-w-[300px] w-full space-y-6 px-4">
    //       <nav className="rounded-3xl border border-gray-200 p-6 dark:border-gray-700 space-y-4">
    //         <p className="leading-6 text-gray-700 dark:text-gray-200 text-center">
    //           What&apos;s next?
    //         </p>
    //         <ul>
    //           {resources.map(({ href, text, icon }) => (
    //             <li key={href}>
    //               <a
    //                 className="group flex items-center gap-3 self-stretch p-3 leading-normal text-blue-700 hover:underline dark:text-blue-500"
    //                 href={href}
    //                 target="_blank"
    //                 rel="noreferrer"
    //               >
    //                 {icon}
    //                 {text}
    //               </a>
    //             </li>
    //           ))}
    //         </ul>
    //       </nav>
    //     </div>
    //   </div>
    // </main>
    //  <nav className="bg-[#2B0B04] text-[#F8E1A1] shadow-md sticky top-0 z-50">
    //     <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
    //       {/* Logo */}
    //       <div className="flex items-center space-x-2">
    //         <span className="text-[#EFA726] text-2xl font-serif tracking-wider">
    //           Cook<span className="text-[#C94326]">Spells</span>
    //         </span>
    //       </div>

    //       {/* Desktop Links */}
    //       <div className="hidden md:flex space-x-8 font-medium text-sm">
    //         {links.map((link) => (
    //           <a
    //             key={link.name}
    //             href={link.href}
    //             className="hover:text-[#EFA726] transition-colors duration-200"
    //           >
    //             {link.name}
    //           </a>
    //         ))}
    //       </div>

    //       {/* Mobile Menu Button */}
    //       <button
    //         onClick={() => setOpen(!open)}
    //         className="md:hidden text-[#EFA726] hover:text-[#C94326]"
    //       >
    //         {open ? <X size={24} /> : <Menu size={24} />}
    //       </button>
    //     </div>


    //     {open && (
    //       <div className="md:hidden bg-[#2B0B04] border-t border-[#C94326]/30">
    //         <div className="flex flex-col items-center py-4 space-y-4">
    //           {links.map((link) => (
    //             <a
    //               key={link.name}
    //               href={link.href}
    //               className="text-[#F8E1A1] hover:text-[#EFA726] transition-colors duration-200"
    //               onClick={() => setOpen(false)}
    //             >
    //               {link.name}
    //             </a>
    //           ))}
    //         </div>
    //       </div>
    //     )}
    //   </nav>

    <nav className="bg-[#2B0B04] px-8 py-2 shadow-md flex items-center justify-between">
      <div className="flex items-center">
        <img src="/cookspells-logo.png" alt="CookSpells" className="w-20" />
        <span className="font-serif font-extrabold text-2xl tracking-wide text-[#F4DAA1] drop-shadow-sm">
          Cookspells
        </span>
        {/* <span className="hidden md:inline px-3 py-1 rounded bg-[#EFA726] text-[#2B0B04] text-sm font-medium italic ml-2 shadow">
          Cast your favorite recipes.
        </span> */}
      </div>
      <ul className="flex gap-6 items-center">
        <li>
          <Link
            to="/"
            className="font-serif text-lg text-[#F4DAA1] transition-colors"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/recipes"
            className="font-serif text-lg text-[#F4DAA1] transition-colors"
          >
            Recipes
          </Link>
        </li>
        {/* <li>
          <Link
            to="/recipes/42"
            className="font-serif text-lg text-[#F4DAA1] transition-colors"
            title="Demo loader+param"
          >
            Magic Stew
          </Link>
        </li> */}
        {/* <li>
          <Link
            to="/errors/oops"
            className="font-serif text-lg text-[#F4DAA1] border-b border-dotted border-[#C94326] hover:text-[#C94326]"
            title="Demo Error Boundary"
          >
            Error Demo
          </Link>
        </li> */}
      </ul>
      <Form method="post" action="/add" className="inline">
        <button
          className="font-serif text-base font-bold px-4 py-1 text-[#2B0B04] bg-[#EFA726] rounded transition-all shadow"
          type="submit"
          title="Demo Action/Mutation"
        >
          Add Recipe
        </button>
      </Form>
    </nav>
  );
}

const resources = [
  {
    href: "https://reactrouter.com/docs",
    text: "React Router Docs",
    icon: ""
  },
  {
    href: "https://rmx.as/discord",
    text: "Join Discord",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="20"
        viewBox="0 0 24 20"
        fill="none"
        className="stroke-gray-600 group-hover:stroke-current dark:stroke-gray-300"
      >
        <path
          d="M15.0686 1.25995L14.5477 1.17423L14.2913 1.63578C14.1754 1.84439 14.0545 2.08275 13.9422 2.31963C12.6461 2.16488 11.3406 2.16505 10.0445 2.32014C9.92822 2.08178 9.80478 1.84975 9.67412 1.62413L9.41449 1.17584L8.90333 1.25995C7.33547 1.51794 5.80717 1.99419 4.37748 2.66939L4.19 2.75793L4.07461 2.93019C1.23864 7.16437 0.46302 11.3053 0.838165 15.3924L0.868838 15.7266L1.13844 15.9264C2.81818 17.1714 4.68053 18.1233 6.68582 18.719L7.18892 18.8684L7.50166 18.4469C7.96179 17.8268 8.36504 17.1824 8.709 16.4944L8.71099 16.4904C10.8645 17.0471 13.128 17.0485 15.2821 16.4947C15.6261 17.1826 16.0293 17.8269 16.4892 18.4469L16.805 18.8725L17.3116 18.717C19.3056 18.105 21.1876 17.1751 22.8559 15.9238L23.1224 15.724L23.1528 15.3923C23.5873 10.6524 22.3579 6.53306 19.8947 2.90714L19.7759 2.73227L19.5833 2.64518C18.1437 1.99439 16.6386 1.51826 15.0686 1.25995ZM16.6074 10.7755L16.6074 10.7756C16.5934 11.6409 16.0212 12.1444 15.4783 12.1444C14.9297 12.1444 14.3493 11.6173 14.3493 10.7877C14.3493 9.94885 14.9378 9.41192 15.4783 9.41192C16.0471 9.41192 16.6209 9.93851 16.6074 10.7755ZM8.49373 12.1444C7.94513 12.1444 7.36471 11.6173 7.36471 10.7877C7.36471 9.94885 7.95323 9.41192 8.49373 9.41192C9.06038 9.41192 9.63892 9.93712 9.6417 10.7815C9.62517 11.6239 9.05462 12.1444 8.49373 12.1444Z"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];
