import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Journal Categories",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Category Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "sortOrder",
      title: "Display Order",
      type: "number",
      description: "Controls the category order on the website.",
      initialValue: 0,
      validation: (Rule) => Rule.required().integer().min(0),
    }),
    
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
  ],
});