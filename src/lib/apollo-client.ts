import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";

const SPACEX_GRAPHQL_ENDPOINT = "https://spacex-production.up.railway.app/"; 

export function createApolloClient() {
  console.log("🚀 GraphQL endpoint em uso:", SPACEX_GRAPHQL_ENDPOINT);

  return new ApolloClient({
    link: new HttpLink({
      uri: SPACEX_GRAPHQL_ENDPOINT,
    }),
    cache: new InMemoryCache(),
  });
}
