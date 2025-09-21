//All import queries here

export const PRODUCTS_COUNT_QUERY = `
#graphql
  query {
    productsCount(query: "id:>=1000") {
      count
    }
  }
`;

export const CUSTOMERS_COUNT_QUERY = `
#graphql
  query {
    customersCount {
      count
    }
  }
`;

export const POSTS_COUNT_QUERY = `
#graphql
  query BlogsCount {
    blogsCount {
      count
      precision
    }
  }`;

export const ORDERS_COUNT_QUERY = 
` #graphql
  query OrdersCount {
    ordersCount(limit: 2000) {
      count
      precision
    }
  }`;

export const PAGES_COUNT_QUERY = ` #graphql
  query PagesCount {
    pagesCount {
      count
      precision
    }
  }`;

export const TOTAL_SALES_QUERY = ` #graphql
  query TotalSales {
    orders(first: 250) {
      edges {
        node {
          totalPriceSet {
            shopMoney {
              amount
              currencyCode
            }
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }`;
