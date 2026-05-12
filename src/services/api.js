const API_URL =
    "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/5ba7588b-5c53-4aef-a473-b5eaf2e6dca4_food.json";

export const fetchDishes = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();

    return data;
};