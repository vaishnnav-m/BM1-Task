export interface UserResponseData {
   name: {
      first: string;
      last: string;
   };
   location: {
      city: string;
      country: string;
   };
   email: string;
   login: {
      username: string;
   };
   registered: {
      date: string;
   };
   picture: {
      large: string;
   };
}

export interface User {
   id?: number;
   username: string;
   email: string;
   name: {
      first: string;
      last: string;
   };
   picture: {
      large: string;
   };
   location: {
      city: string;
      country: string;
   };
   registeredAt: string;
}