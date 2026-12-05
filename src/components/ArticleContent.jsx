import { PortableText } from "@portabletext/react";

const components = {
    types: {
        image: ({ value }) => {
          if (!value?.url) return null;
      
          return (
            <figure className="my-10">
              <img
                src={value.url}
                alt={value.alt ?? ""}
                loading="lazy"
                className="w-full rounded-xl"
              />
      
              {value.caption && (
                <figcaption className="text-sm text-[#59665e] text-center mt-3">
                  {value.caption}
                </figcaption>
              )}
            </figure>
          );
        },
      },


  block: {
    normal: ({ children }) => (
      <p className="text-lg text-[#59665e] leading-relaxed mb-6">
        {children}
      </p>
    ),

    h2: ({ children }) => (
      <h2 className="text-2xl md:text-3xl font-semibold text-[#294538] mt-12 mb-6">
        {children}
      </h2>
    ),

    h3: ({ children }) => (
      <h3 className="text-xl md:text-2xl font-semibold text-[#294538] mt-8 mb-4">
        {children}
      </h3>
    ),

    h4: ({ children }) => (
      <h4 className="text-lg font-semibold text-[#294538] mt-6 mb-3">
        {children}
      </h4>
    ),

    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[#294538] bg-[#e7e9dc] px-6 py-5 my-8 italic text-[#294538] rounded-r-lg">
        {children}
      </blockquote>
    ),
  },

  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 mb-6 space-y-3 text-lg text-[#59665e]">
        {children}
      </ul>
    ),

    number: ({ children }) => (
      <ol className="list-decimal pl-6 mb-6 space-y-3 text-lg text-[#59665e]">
        {children}
      </ol>
    ),
  },

  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-[#294538]">
        {children}
      </strong>
    ),

    em: ({ children }) => (
      <em>{children}</em>
    ),

    code: ({ children }) => (
      <code className="bg-[#e7e9dc] text-[#294538] px-1.5 py-0.5 rounded text-sm">
        {children}
      </code>
    ),

    link: ({ children, value }) => {
      const href = value?.href ?? "";

      if (!/^(https?:\/\/|mailto:)/i.test(href)) {
        return <span>{children}</span>;
      }

      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#294538] underline underline-offset-4"
        >
          {children}
        </a>
      );
    },
  },
};

export const ArticleContent = ({ content }) => {
  return (
    <PortableText
      value={content ?? []}
      components={components}
    />
  );
};