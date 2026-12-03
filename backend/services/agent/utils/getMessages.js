import axios from 'axios';

export const getMessages = async (conversationId) => {
    try {
        const { data } = await axios.get(`${process.env.CHAT_SERVICE}/get-messages/${conversationId}`);
        return data;
    } catch (error) {
        console.log("Error in getMessages Util file: ", error);
        return null;
    }
}