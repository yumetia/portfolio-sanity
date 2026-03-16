import { defineType, defineField } from 'sanity'

export default defineType({
    name: 'experiences',
    title: 'Experiences',
    type: 'document',
    fields:[
        defineField({
            name: 'order',
            title: 'Order',
            type: 'number',
            description: 'Lower number = appears first (1, 2, 3...)'
        }),
        defineField({
            name: 'role',
            title: 'Role',
            type: 'object',
            fields:[
                {name: 'en', type: 'string', title:'English'},
                {name: 'de', type: 'string', title:'Deutsch'},
                {name: 'fr', type: 'string', title:'French'},
                {name: 'ja', type: 'string', title:'Japanese'},
            ]
        }),
        defineField({
            name: 'at',
            title: 'At',
            type: 'string',
        }),
        defineField({
            name:'period',
            title:'Period',
            type:'object',
            fields:[
                {name: 'en', type: 'string', title:'English'},
                {name: 'de', type: 'string', title:'Deutsch'},
                {name: 'fr', type: 'string', title:'French'},
                {name: 'ja', type: 'string', title:'Japanese'},
            ]
        }),

        defineField({
            name:'description',
            title:'Description',
            type: 'object',
            fields:[
                {name: 'en', type: 'array', title:'English',of:[{type:'text',rows:2}]},
                {name: 'de', type: 'array', title:'Deutsch',of:[{type:'text',rows:2}]},
                {name: 'fr', type: 'array', title:'French',of:[{type:'text',rows:2}]},
                {name: 'ja', type: 'array', title:'Japanese',of:[{type:'text',rows:2}]},
            ]
        }),
        // img
        defineField({
            name:'image',
            title:'Image',
            type:'image',
        })

    ]
})