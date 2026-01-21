import type { User, UserResponseData } from "../types/users.types";

export const mapUserFromApi = (user: UserResponseData): User => ({
  username: user.login.username,
  email: user.email,

  name: {
    first: user.name.first,
    last: user.name.last,
  },

  picture: {
    large: user.picture.large,
  },

  location: {
    city: user.location.city,
    country: user.location.country,
  },

  registeredAt: user.registered.date,
});
