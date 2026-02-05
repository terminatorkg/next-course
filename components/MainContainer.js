import React from 'react';
import A from "./A";
import Head from "next/head";

const MainContainer = ({children, keywords}) => {

    return (
        <>
            <Head>
                <meta keywords={"olx-kg, next" + keywords}></meta>
                <title>Главная страница</title>
            </Head>

            <div className="navbar">
                <A href={'/'} text="Home"/>
                <A href={'/users'} text="Ползователи"/>
                <A href={"/about"} text={"О нас"} />
                {/*<Link   href="/" >*/}
                {/*    <div className={'link'}>Главная</div>*/}
                {/*</Link>*/}
                {/*<Link  href="/users">*/}
                {/*   <div className={'link'}>Ползователи</div>*/}
                {/*</Link>*/}

            </div>
            <div>
                {children}
            </div>
            <style jsx>
                {`
                .navbar {
                background: orange;
                padding: 10px;
                }

             `}
            </style>
        </>
    );
};

export default MainContainer;
