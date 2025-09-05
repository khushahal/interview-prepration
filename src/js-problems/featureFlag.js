// Implement a feature flag that can be used for A/B testing and it should have ttl of 30 minutes and it can be stored in the local storage as well.


const TTL_TIME_OUT = 30 * 60 * 1000;

const FEATURE_FLAG = {
    expireTime: null
} 




const getFeatureFlag = (featureId, defaultValue) => {
    if (FEATURE_FLAG.expireTime &&(FEATURE_FLAG.expireTime - TTL_TIME_OUT) > Date.now()) {
        return FEATURE_FLAG[featureId].value;
    }
    return null;
}