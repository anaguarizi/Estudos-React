import { useState } from 'react';


export default function useIndex() {
    const [text, setText] = useState('');
    const [tweetList, setTweetList] = useState([]);
    const maxLength = 125;

    const tweet = {
        date: new Date(),
        text: text,
        user: {
            name: 'Ana Clara',
            username: 'anaguarizi',
            pfp: 'https://github.com/anaguarizi.png'
        }
    }

    function onTextChange(event) {
        const text = event.target.value;
        if (text.length <= maxLength) {
            setText(text);
        }
    }

    function sendTweet() {
        setTweetList([...tweetList, tweet]);
    }

    return{
        text,
        onTextChange,
        maxLength,
        sendTweet,
        tweetList,
        tweet
    }
}