import {test} from '@playwright/test'

/*test("Test1", async()=>{
    console.log("test1");
})
test("Test2", async()=>{
    console.log("test2");
})
test.only("Test3", async()=>{
    console.log("test3");
})
test("Test4", async()=>{
    console.log("test4");
})
test("Test5", async()=>{
    console.log("test5");
})*/

test.describe.only('login', async()=>{
    console.log("outer test 1");
    test('password button', async({page})=>{
        console.log("inner test 1");
    })
    test('password button 2', async({page})=>{//
        console.log("inner test 2");
    })
})


/*test.fail("failed test case", async()=>{
    await page.goto("https://amazon.in/")
})*/