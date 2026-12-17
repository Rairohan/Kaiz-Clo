import {createClient} from '@sanity/client'

export const client = createClient({
    projectId:import.meta.env.hrfouedb,
    dataset:import.meta.env.production,
    apiVersion:'2025-01-01',
    useCdn:true,
})