export type MediaType='Movie'|'Series'|'Game';
export type Status='Planned'|'InProgress'|'Completed'|'OnHold'|'Dropped';
export interface Media {id:string;title:string;mediaType:MediaType;posterUrl:string;backdropUrl?:string;description:string;releaseYear:number;rating:number;ratingCount:number;genres:string[];status?:Status;progress?:number;metadata?:string}
export interface Activity {id:string;user:string;avatar:string;action:string;title:string;image:string;time:string;rating?:number}
export interface User {id:string;username:string;displayName:string;email:string;avatarUrl:string;role:'User'|'Admin'}
export interface Paged<T>{items:T[];page:number;pageSize:number;totalItems:number;totalPages:number}
