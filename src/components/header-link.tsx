import { Fragment } from "react";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const routes = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "ASSY",
    path: "/assy/",
  },
  {
    name: "PCB",
    path: "/pcb/adefect/",
  },
  {
    name: "PE2",
    path: "/pe2/adefect/",
  },
  {
    name: "Export",
    path: "/export/",
  },
];

export default function HeaderLink() {
  const activePathName = usePathname();
  const routesLength = routes.length;

  return (
    <nav>
      <Separator orientation="vertical" />
      <ul className="flex gap-x-4">
        {routes.map((route, index) => {
          return (
            <Fragment key={`navLink-${route.path}`}>
              <li className="relative">
                <Link
                  href={route.path}
                  className={cn(
                    "relative block w-20 py-1 text-center text-muted-foreground transition hover:text-foreground",
                    {
                      "text-primary-foreground hover:text-primary-foreground":
                        activePathName.includes(
                          route.name.toLocaleLowerCase(),
                        ) ||
                        (activePathName === route.path &&
                          activePathName === "/"),
                    },
                  )}
                >
                  {route.name}
                </Link>

                {(activePathName.includes(route.name.toLocaleLowerCase()) ||
                  (activePathName === route.path &&
                    activePathName === "/")) && (
                  <motion.div
                    layoutId="header-active-route"
                    className="absolute bottom-0 -z-10 h-full w-full rounded-md bg-primary"
                  ></motion.div>
                )}
              </li>
              {index < routesLength - 1 && (
                <div>
                  <Separator orientation="vertical" />
                </div>
              )}
            </Fragment>
          );
        })}
      </ul>
    </nav>
  );
}
