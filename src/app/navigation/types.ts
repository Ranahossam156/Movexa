export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
};

export type MainStackParamList = {
  MoviesList: undefined;
  MovieDetails: {
    movieId: number;
  };
  Search: undefined;
};
