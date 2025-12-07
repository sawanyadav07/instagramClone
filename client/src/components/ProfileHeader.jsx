import React from 'react';
import styled from 'styled-components';

const Wrapper = styled.div`display:flex;gap:16px;align-items:center;padding:16px 0;`;
const Avatar = styled.div`width:80px;height:80px;border-radius:50%;background:#222;display:flex;align-items:center;justify-content:center;font-size:28px;color:#fff;`;
const Info = styled.div``;


export default function ProfileHeader({user}){
return (
<Wrapper>
<Avatar>{user?.username?.[0]?.toUpperCase() || 'U'}</Avatar>
<Info>
<div style={{fontWeight:700}}>{user?.username}</div>
<div style={{color:'#9a9a9a'}}>{user?.bio || 'No bio'}</div>
</Info>
</Wrapper>
);
}