import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Projects',
  type: 'document',
  fields: [
    defineField({
      name: 'order',
      title: 'Order',
      type: 'number',
      description: 'Lower number = appears first (1, 2, 3...)'
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'object',
      fields: [
        { name: 'en', type: 'string', title: 'English' },
      ]
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'object',
      fields: [
        { name: 'en', type: 'text', title: 'English' },
        { name: 'fr', type: 'text', title: 'French' },
        { name: 'de', type: 'text', title: 'German' },
        { name: 'ja', type: 'text', title: 'Japanese' }
      ]
    }),
    defineField({
      name: 'github',
      title: 'Github',
      type: 'url'
    }),
    defineField({
      name: 'demo',
      title: 'Live demo',
      type: 'url'
    }),
    defineField({
      name: 'image',
      title: 'Project image',
      type: 'array',
      of:[
        {
          type: 'image',
        }
      ]
    }),
    defineField({
      name: 'tech',
      title: 'Tech stack',
      type: 'array',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'rncp',
      title: 'Rncp key-words',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        list:[
          {title: 'mockup', value: 'mockup'},
          {title: 'presentation', value: 'presentation'},
          {title: 'architecture', value: 'architecture'},
          {title: 'spec-tech', value: 'spec-tech'},
          {title: 'prototype', value: 'prototype'},
          {title: 'env-work', value: 'env-work'},
          {title: 'cdc', value: 'cdc'},
        ]
      }
    })
  ],
  preview: {
    select: {
      title: 'title.en',
      media: 'images.0'
    }
  }
})

