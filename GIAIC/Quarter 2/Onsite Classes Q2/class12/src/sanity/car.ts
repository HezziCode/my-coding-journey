// sanity/pet.ts
// eslint-disable-next-line import/no-anonymous-default-export
export default {
    name: 'car',
    type: 'document',
    title: 'Car',
    fields: [
        {
            name: 'name',
            type: 'string',
            title: 'Name'
        },
        {
            name: 'price',
            type: 'number',
            title: 'Price'
        },
        {
            name: 'image',
            type: 'image',
            title: 'image'
        }
    ]
}