export const CREATE_CUSTOMER = `mutation CustomerCreate($input:CustomerCreateInput!){
  customerCreate(input:$input){
    customer{id, email, firstName, lastName, acceptsMarketing}
    customerUserErrors{field message}
  }
}`;

export const LOGIN_USER = `mutation Login($email:String!, $password:String!){
  customerAccessTokenCreate(input:{email: $email, password:$password}){
    customerAccessToken{accessToken}
    customerUserErrors{field message}
  }
}`;

export const GET_CUSTOMER = `
  query GetCustomer($token: String!) {
    customer(customerAccessToken: $token) {
      id
      firstName
      lastName
      email
      phone
      acceptsMarketing

      addresses(first: 10) {
        edges {
          node {
            id
            address1
            address2
            city
            country
            zip
          }
        }
      }

      orders(first: 10) {
        edges {
          node {
            id
            orderNumber
            processedAt
            totalPrice {
              amount
              currencyCode
            }
            financialStatus
            fulfillmentStatus
          }
        }
      }
    }
  }
`;

// ADD ADDRESS
export const CREATE_ADDRESS = `
  mutation AddAddress($token: String!, $address: MailingAddressInput!) {
    customerAddressCreate(
      customerAccessToken: $token
      address: $address
    ) {
      customerAddress {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// UPDATE ADDRESS
export const UPDATE_ADDRESS = `
  mutation UpdateAddress($token: String!, $id: ID!, $address: MailingAddressInput!) {
    customerAddressUpdate(
      customerAccessToken: $token
      id: $id
      address: $address
    ) {
      customerAddress {
        id
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// DELETE ADDRESS
export const DELETE_ADDRESS = `
  mutation DeleteAddress($token: String!, $id: ID!) {
    customerAddressDelete(
      customerAccessToken: $token
      id: $id
    ) {
      deletedCustomerAddressId
      userErrors {
        field
        message
      }
    }
  }
`;
