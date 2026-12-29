import type { JSX } from "react";

interface ColorsTableProps {
    colorScale: string[];
}

export default function ColorsTable({ colorScale }: ColorsTableProps): JSX.Element {
    const numberScale = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

    return (
        <>
            <table className="table">
                <caption>Available Colors</caption>
                <thead>
                <tr key="types">
                    <th key="color" id="color" rowSpan={2} aria-label="Color">
                    </th>
                    <th key="lght-des" id="lght-des" colSpan={3}>
                        Light Desaturated
                    </th>
                    <th key="lght-sat" id="lght-sat" colSpan={3}>
                        Light Saturated
                    </th>
                    <th key="medium" id="md-sat" colSpan={3}>
                        Medium
                    </th>
                    <th key="dark" id="dark" colSpan={2}>
                        Dark
                    </th>
                </tr>
                <tr key="scales">
                    <th key="scale-1" id="scale-1" headers="lght-des">
                        1
                    </th>
                    <th key="scale-2" id="scale-2" headers="lght-des">
                        2
                    </th>
                    <th key="scale-3" id="scale-3" headers="lght-des">
                        3
                    </th>
                    <th key="scale-4" id="scale-4" headers="lght-sat">
                        4
                    </th>
                    <th key="scale-5" id="scale-5" headers="lght-sat">
                        5
                    </th>
                    <th key="scale-6" id="scale-6" headers="lght-sat">
                        6
                    </th>
                    <th key="scale-7" id="scale-7" headers="md-sat">
                        7
                    </th>
                    <th key="scale-8" id="scale-8" headers="md-sat">
                        8
                    </th>
                    <th key="scale-9" id="scale-9" headers="md-sat">
                        9
                    </th>
                    <th key="scale-10" id="scale-10" headers="md-desat">
                        10
                    </th>
                    <th key="scale-11" id="scale-11" headers="md-desat">
                        11
                    </th>
                    <th key="scale-12" id="scale-12" headers="md-desat">
                        12
                    </th>
                </tr>
                </thead>
                <tbody>
                {colorScale.map((scale, index) => (
                    <tr key={`row-${index}`}>
                        <th
                            key={`color-${scale}`}
                            id={scale}
                            headers="color"
                        >{`${scale[0].toUpperCase()}${scale.slice(1)}`}</th>
                        {numberScale.map((i) => {
                            return (
                                <td key={`${scale}-${i}`}>
                                    <div
                                        key={`color-${scale}-${i}`}
                                        className="background"
                                        style={{
                                            backgroundColor: `var(--${scale}-${i})`,
                                            opacity: 1,
                                        }}
                                    ></div>
                                    {`${scale}-${i}`}
                                </td>
                            );
                        })}
                    </tr>
                ))}
                </tbody>
            </table>
        </>
    );
}
