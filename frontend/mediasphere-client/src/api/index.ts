import {api} from './client';import type {Activity,Media,Paged,User} from '../types';
export const authApi={login:(email:string,password:string)=>api.post('/auth/login',{email,password}),register:(body:object)=>api.post('/auth/register',body),me:()=>api.get<User>('/auth/me')};
export const mediaApi={search:(params:object)=>api.get<Paged<Media>>('/search',{params}),details:(id:string)=>api.get<Media>(`/media/${id}`),featured:()=>api.get<Media[]>('/media/featured')};
export const libraryApi={get:(params={})=>api.get<Paged<Media>>('/library/me',{params}),upsert:(mediaId:string,status:string,progress?:number)=>api.put(`/library/${mediaId}`,{status,progressPercentage:progress}),remove:(id:string)=>api.delete(`/library/${id}`)};
export const feedApi={get:()=>api.get<Paged<Activity>>('/feed')};
