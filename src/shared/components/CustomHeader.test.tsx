import { describe, expect, test } from "vitest";
import { CustomHeader } from "./CustomHeader";
import { render, screen} from "@testing-library/react";

describe('CustomHeader', () => {

    const title = 'Test title'

    test('should render the tittle correctly', () =>{
       render(<CustomHeader title = {title} />)

       expect(screen.getByText(title)).toBeDefined();
    });

    test('should render the desciption when provied', () => {
       
        render(<CustomHeader title={title}/>)
        expect(screen.getByText(title)).toBeDefined();

    });

    test('should not render description when not provied', () =>{


    });
})