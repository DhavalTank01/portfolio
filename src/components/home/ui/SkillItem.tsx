import type { ISkillListItem } from "@/types";
import Image from "next/image";
import { getBasePath } from "@/utils/basePath";
import CardBox from "@/components/core/CardBox";
import Row from "@/components/core/Row";
import Column from "@/components/core/Column";

const SkillItem = ({ data }: { data: ISkillListItem }) => {
  return (
    <CardBox classNames="p-4 items-center justify-start rounded-[var(--borderRadius)] border border-[rgba(255,255,255,0.10)] dark:bg-[var(--primaryColor5)] bg-[var(--primaryColor5)] shadow-[2px_4px_16px_0px_rgba(100,100,100,0.06)_inset] w-full group">
      <p className="text-lg/6 font-semibold text-center">{data.title}</p>

      {data.items.length > 0 ? (
        <Row classNames="gap-4 mt-8 flex-wrap justify-center items-center">
          {data.items.map((skill, index) => {
            if (!skill.icon) {
              return (
                <span
                  key={`skill-item-${index}`}
                  className="rounded-[var(--borderRadius)] border border-[var(--textColor50)] py-1.5 px-3 text-xs/6 font-normal text-[var(--textColor)]"
                >
                  {skill.title}
                </span>
              );
            }

            return (
              <Column
                key={`skill-item-${index}`}
                classNames="items-center gap-1 text-[var(--textColor)]"
              >
                <Image
                  src={`${getBasePath()}${skill.icon}`}
                  alt={`logo-${skill.title}`}
                  width={144}
                  height={144}
                  sizes="100%"
                  loading="lazy"
                  className="w-12 lg:w-14 h-auto aspect-square object-cover"
                />

                <p className="text-xs/6 font-normal">{skill.title}</p>
              </Column>
            );
          })}
        </Row>
      ) : null}
    </CardBox>
  );
};

export default SkillItem;
