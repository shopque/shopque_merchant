export default async function ServerWrapper({
    apiFunc,
    Component,
    dependentProps,
    propkeys,
    componentProps = {},
}) {
    const data = await apiFunc(dependentProps);

    return <Component {...componentProps} {...{ [propkeys || 'data']: data }} />;
}
