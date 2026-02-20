#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, symbol_short, Address, Env};
use sst_token::SstTokenClient;

#[derive(Clone)]
#[contracttype]
pub enum DataKey {
    TotalStaked,
    StakedBalance(Address),
    TokenContract,
    RewardRate, 
}

#[contract]
pub struct StakingContract;

#[contractimpl]
impl StakingContract {
    pub fn initialize(env: Env, token_contract: Address, reward_rate: i128) {
        if env.storage().instance().has(&DataKey::TokenContract) {
            panic!("already initialized");
        }
        env.storage().instance().set(&DataKey::TokenContract, &token_contract);
        env.storage().instance().set(&DataKey::RewardRate, &reward_rate);
    }

    pub fn stake(env: Env, user: Address, amount: i128) {
        user.require_auth();
        if amount <= 0 {
            panic!("amount must be positive");
        }

        let mut total_staked: i128 = env.storage().instance().get(&DataKey::TotalStaked).unwrap_or(0);
        total_staked += amount;
        env.storage().instance().set(&DataKey::TotalStaked, &total_staked);

        let mut user_balance: i128 = env.storage().persistent().get(&DataKey::StakedBalance(user.clone())).unwrap_or(0);
        user_balance += amount;
        env.storage().persistent().set(&DataKey::StakedBalance(user.clone()), &user_balance);

        env.events().publish((symbol_short!("Stake"), user.clone()), amount);
    }

    pub fn unstake(env: Env, user: Address, amount: i128) {
        user.require_auth();
        if amount <= 0 {
            panic!("amount must be positive");
        }

        let mut user_balance: i128 = env.storage().persistent().get(&DataKey::StakedBalance(user.clone())).unwrap_or(0);
        if user_balance < amount {
            panic!("insufficient balance to unstake");
        }
        user_balance -= amount;
        env.storage().persistent().set(&DataKey::StakedBalance(user.clone()), &user_balance);

        let mut total_staked: i128 = env.storage().instance().get(&DataKey::TotalStaked).unwrap_or(0);
        total_staked -= amount;
        env.storage().instance().set(&DataKey::TotalStaked, &total_staked);

        env.events().publish((symbol_short!("Unstake"), user.clone()), amount);
    }

    pub fn get_total_staked(env: Env) -> i128 {
        env.storage().instance().get(&DataKey::TotalStaked).unwrap_or(0)
    }

    pub fn balance_of(env: Env, user: Address) -> i128 {
        env.storage().persistent().get(&DataKey::StakedBalance(user)).unwrap_or(0)
    }

    pub fn claim_rewards(env: Env, user: Address) {
        user.require_auth();

        let user_balance: i128 = env.storage().persistent().get(&DataKey::StakedBalance(user.clone())).unwrap_or(0);
        if user_balance == 0 {
            panic!("no staked balance");
        }

        let reward_rate: i128 = env.storage().instance().get(&DataKey::RewardRate).unwrap_or(0);
        let reward_amount = user_balance * reward_rate / 100;

        if reward_amount > 0 {
            let token_id: Address = env.storage().instance().get(&DataKey::TokenContract).unwrap();
            let token_client = SstTokenClient::new(&env, &token_id);
            
            token_client.mint(&user, &reward_amount);

            env.events().publish((symbol_short!("Reward"), user.clone()), reward_amount);
        }
    }
}

mod test;
