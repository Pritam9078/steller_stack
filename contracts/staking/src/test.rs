#![cfg(test)]

use crate::{StakingContract, StakingContractClient};
use sst_token::{SstToken, SstTokenClient};
use soroban_sdk::{testutils::Address as _, Address, Env};

#[test]
fn test_staking_flow() {
    let env = Env::default();
    env.mock_all_auths();

    // 1. Deploy Token
    let token_id = env.register_contract(None, SstToken);
    let token_client = SstTokenClient::new(&env, &token_id);

    // 2. Deploy Staking
    let staking_id = env.register_contract(None, StakingContract);
    let staking_client = StakingContractClient::new(&env, &staking_id);

    let user = Address::generate(&env);

    token_client.initialize(&staking_id); // Staking contract is the admin of the token
    staking_client.init(&token_id, &10); // 10% reward rate

    assert_eq!(staking_client.get_total_staked(), 0);

    // User stakes 100
    staking_client.stake(&user, &100);

    assert_eq!(staking_client.get_total_staked(), 100);
    assert_eq!(staking_client.staked_balance(&user), 100);

    // User claims rewards (100 * 10% = 10)
    staking_client.claim_rewards(&user);
    assert_eq!(token_client.balance_of(&user), 10);

    // User unstakes 50
    staking_client.unstake(&user, &50);
    assert_eq!(staking_client.get_total_staked(), 50);
    assert_eq!(staking_client.staked_balance(&user), 50);
}
