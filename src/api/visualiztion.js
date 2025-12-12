import request from '@/utils/request'


export function getVisualization() {
    return request({
        url: '/visualization'
    })
}