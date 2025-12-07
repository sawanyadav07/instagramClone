import React from 'react';
import styled from 'styled-components';


const Card = styled.div`
background: ${({theme}) => theme.colors.card};
border-radius:8px; padding:14px; margin-bottom:14px; border:1px solid rgba(255,255,255,0.03);
`;
const Author = styled.div`font-weight:600; color:${({theme})=>theme.colors.text}; margin-bottom:8px;`;
const Img = styled.img`width:100%;border-radius:6px; margin-top:8px;`;


export default function PostCard({post}){
return (
<Card>
<Author>{post.user?.username || 'Unknown'}</Author>
<div>{post.caption}</div>
{post.image && <Img src={post.image} alt="post" />}
</Card>
);
}