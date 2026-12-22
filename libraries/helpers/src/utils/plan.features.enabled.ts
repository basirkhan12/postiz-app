// The plans list AI features, but each one only works when the instance has
// the keys of the service behind it: the billing screens show a feature only
// when it is configured, so no plan advertises something that cannot run.
export const planFeaturesEnabled = () => {
  return {
    ai: !!process.env.OPENAI_API_KEY,
    aiVideos: !!process.env.FAL_KEY || !!process.env.EVOLINK_API_KEY,
    clipping:
      !!process.env.RUNPOD_API_KEY && !!process.env.RUNPOD_CLIPPER_ENDPOINT_ID,
  };
};
