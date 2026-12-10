import type { ISkillListItem } from "@/types";
import Image from "next/image";
import { getBasePath } from "@/utils/basePath";
import CardBox from "@/components/core/CardBox";
import Row from "@/components/core/Row";

const SkillItem = ({ data }: { data: ISkillListItem }) => {
  return (
    <CardBox classNames="p-4 items-center justify-start rounded-[var(--borderRadius)] border border-[rgba(255,255,255,0.10)] dark:bg-[var(--primaryColor5)] bg-[var(--primaryColor5)] shadow-[2px_4px_16px_0px_rgba(100,100,100,0.06)_inset] w-full group !overflow-visible">
      <p className="text-lg/6 font-semibold text-center">{data.title}</p>

      {data.items.length > 0 ? (
        <Row classNames="gap-5 mt-8 flex-wrap justify-center items-center">
          {data.items.map((skill, index) => {
            return (
              <div
                key={`skill-item-${index}`}
                tabIndex={0}
                aria-label={skill.title}
                className="relative flex flex-col items-center justify-center group/skill focus:outline-none"
              >
                {skill.icon ? (
                  <Image
                    src={`${getBasePath()}${skill.icon}`}
                    alt={`logo-${skill.title}`}
                    width={144}
                    height={144}
                    sizes="100%"
                    loading="lazy"
                    className="w-12 lg:w-14 h-auto aspect-square object-contain transition-transform duration-200 group-hover/skill:scale-110 group-focus-visible/skill:scale-110"
                  />
                ) : null}

                <span
                  role="tooltip"
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap rounded-md border border-[rgba(255,255,255,0.15)] bg-[var(--dialogColor)] px-2.5 py-1 text-xs font-medium text-[var(--textColor)] shadow-lg opacity-0 scale-95 transition-all duration-150 group-hover/skill:opacity-100 group-hover/skill:scale-100 group-focus-visible/skill:opacity-100 group-focus-visible/skill:scale-100"
                >
                  {skill.title}
                </span>
              </div>
            );
          })}
        </Row>
      ) : null}
    </CardBox>
  );
};

export default SkillItem;
