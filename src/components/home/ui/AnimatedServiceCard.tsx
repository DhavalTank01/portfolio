"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/utils/cn";
import { IServiceItem } from "@/types";
import Image from "next/image";
import { getBasePath } from "@/utils/basePath";

const ICON_LABELS: Record<string, string> = {
  "/skills/react.svg": "React.js",
  "/skills/nextjs.png": "Next.js",
  "/skills/redux.svg": "Redux Toolkit",
  "/skills/html.svg": "HTML5",
  "/skills/css.svg": "CSS3",
  "/skills/sass.svg": "SCSS",
  "/skills/javascript.svg": "JavaScript",
  "/skills/nodejs.svg": "Node.js",
  "/skills/express.svg": "Express.js",
  "/skills/firebase.svg": "Firebase",
  "/skills/socket-io.png": "Socket.io",
  "/skills/mongodb.svg": "MongoDB",
  "/skills/git.svg": "Git",
  "/skills/github.svg": "GitHub",
  "/skills/ubuntu.png": "Ubuntu",
  "/skills/aws.svg": "AWS",
  "/skills/mysql.svg": "MySQL",
  "/skills/postgresql.svg": "PostgreSQL",
  "/skills/sqlite.svg": "SQLite",
  "/images/logical-thinking.png": "Problem Solving",
  "/images/collaboration.png": "Collaboration",
  "/images/analytical-skills.png": "Analytical Skills",
};

function getIconLabel(iconPath: string): string {
  if (ICON_LABELS[iconPath]) return ICON_LABELS[iconPath];
  const fileName = iconPath.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "Skill";
  return fileName.charAt(0).toUpperCase() + fileName.slice(1);
}

export function AnimatedServiceCard({
  item,
}: Readonly<{ item: IServiceItem }>) {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  return (
    <Card className="z-20 !overflow-visible">
      <div className="relative">
        {hoveredLabel ? (
          <span
            role="tooltip"
            className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 z-[60] whitespace-nowrap rounded-md border border-[rgba(255,255,255,0.15)] bg-[var(--dialogColor)] px-2.5 py-1 text-xs font-medium text-[var(--textColor)] shadow-lg"
          >
            {hoveredLabel}
          </span>
        ) : null}
        <CardSkeletonContainer>
          <IconSkeleton item={item} onHoverIcon={setHoveredLabel} />
        </CardSkeletonContainer>
      </div>
      <CardTitle>{item.title}</CardTitle>
      <CardDescription>{item.description}</CardDescription>
    </Card>
  );
}

const ICON_SIZES = [
  { container: "h-8 w-8 circle-1", img: "h-4 w-4" },
  { container: "h-12 w-12 circle-2", img: "h-6 w-6" },
  { container: "circle-3", img: "h-8 w-8" },
  { container: "h-12 w-12 circle-4", img: "h-6 w-6" },
  { container: "h-8 w-8 circle-5", img: "h-4 w-4" },
];

const IconSkeleton = ({
  item,
  onHoverIcon,
}: Readonly<{
  item: IServiceItem;
  onHoverIcon: (label: string | null) => void;
}>) => {
  return (
    <div className="overflow-hidden h-full relative flex items-center justify-center">
      <div className="flex flex-row flex-shrink-0 justify-center items-center gap-2">
        {ICON_SIZES.map((size, idx) => {
          const iconPath = item.icons[idx];
          if (!iconPath) return null;
          const label = getIconLabel(iconPath);
          return (
            <div
              key={`service-icon-${idx}`}
              tabIndex={0}
              aria-label={label}
              onMouseEnter={() => onHoverIcon(label)}
              onMouseLeave={() => onHoverIcon(null)}
              onFocus={() => onHoverIcon(label)}
              onBlur={() => onHoverIcon(null)}
              className="cursor-pointer focus:outline-none transition-transform duration-150 hover:scale-110 focus-visible:scale-110"
            >
              <IconContainer className={size.container}>
                <Image
                  src={`${getBasePath()}${iconPath}`}
                  alt={label}
                  width={144}
                  height={144}
                  sizes="100%"
                  loading="lazy"
                  className={cn(size.img, "aspect-square object-contain")}
                />
              </IconContainer>
            </div>
          );
        })}
      </div>

      <div className="h-40 w-px absolute top-20 m-auto z-40 bg-gradient-to-b from-transparent via-[var(--primaryColor)] to-transparent animate-move pointer-events-none">
        <div className="w-10 h-32 top-1/2 -translate-y-1/2 absolute -left-10">
          <Sparkles />
        </div>
      </div>
    </div>
  );
};

const Sparkles = () => {
  const randomMove = () => Math.random() * 2 - 1;
  const randomOpacity = () => Math.random();
  const random = () => Math.random();
  return (
    <div className="absolute inset-0">
      {[...Array(12)].map((_, i) => (
        <motion.span
          key={`star-${i}`}
          animate={{
            top: `calc(${random() * 100}% + ${randomMove()}px)`,
            left: `calc(${random() * 100}% + ${randomMove()}px)`,
            opacity: randomOpacity(),
            scale: [1, 1.2, 0],
          }}
          transition={{
            duration: random() * 2 + 4,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            position: "absolute",
            top: `${random() * 100}%`,
            left: `${random() * 100}%`,
            width: `2px`,
            height: `2px`,
            borderRadius: "50%",
            zIndex: 1,
          }}
          className="inline-block bg-white"
        ></motion.span>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "relative w-full h-full mx-auto overflow-hidden rounded-[var(--borderRadius)] border border-[rgba(255,255,255,0.10)] dark:bg-[var(--primaryColor5)] bg-[var(--primaryColor5)] shadow-[2px_4px_16px_0px_rgba(100,100,100,0.06)_inset] group",
        className
      )}
    >
      <div className="relative z-50">
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};

export const CardTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h3
      className={cn(
        "text-lg lg:text-xl xl:text-2xl font-semibold text-[var(--primaryColor)] dark:text-[var(--primaryColor)] py-2 tracking-wide",
        className
      )}
    >
      {children}
    </h3>
  );
};

export const CardDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        "text-sm/6 lg:text-base/6 font-normal tracking-wide",
        className
      )}
    >
      {children}
    </p>
  );
};

export const CardSkeletonContainer = ({
  className,
  children,
  showGradient = true,
}: {
  className?: string;
  children: React.ReactNode;
  showGradient?: boolean;
}) => {
  return (
    <div
      className={cn(
        "rounded-[var(--borderRadius)] z-40 mb-4",
        className,
        showGradient &&
          "bg-bg-[rgba(40,40,40,0.70)] dark:bg-[rgba(40,40,40,0.70)] [mask-image:radial-gradient(50%_50%_at_50%_50%,white_0%,transparent_100%)]"
      )}
    >
      {children}
    </div>
  );
};

const IconContainer = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        `h-16 w-16 rounded-full flex items-center justify-center bg-[rgba(248,248,248,0.01)]
    shadow-[0px_0px_8px_0px_rgba(248,248,248,0.25)_inset,0px_32px_24px_-16px_rgba(0,0,0,0.40)]
    `,
        className
      )}
    >
      {children}
    </div>
  );
};
