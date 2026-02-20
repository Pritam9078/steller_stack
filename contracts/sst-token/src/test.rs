#![cfg(test)]

use crate::{SstToken, SstTokenClient};
use soroban_sdk::{testutils::Address as _, Address, Env};

#[test]
fn test_mint_and_balance() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register_contract(None, SstToken);
    let client = SstTokenClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);

    client.initialize(&admin);

    assert_eq!(client.balance_of(&user), 0);

    client.mint(&user, &1000);

    assert_eq!(client.balance_of(&user), 1000);
}

#[test]
fn test_transfer() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register_contract(None, SstToken);
    let client = SstTokenClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user1 = Address::generate(&env);
    let user2 = Address::generate(&env);

    client.initialize(&admin);

    client.mint(&user1, &500);
    assert_eq!(client.balance_of(&user1), 500);

    client.transfer(&user1, &user2, &200);

    assert_eq!(client.balance_of(&user1), 300);
    assert_eq!(client.balance_of(&user2), 200);
}
