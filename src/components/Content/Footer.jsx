import { FaRegCopyright } from "react-icons/fa";
import '../../styles/style.scss'

export const Footer = () => {

    return (
            <div className = "footer">
                <div className="copyright-wrapper">
                    <label className="copyright-icon">
                        <FaRegCopyright />
                    </label>
                    <label>
                        {new Date().getFullYear()} Created and maintained by <a className="web-link" href={__AUTHOR_PROFILE__} target="_blank">{__AUTHOR__}</a>
                    </label>
                    <br/>
                    <label className="shifted-footer-text">
                        View project repository + source code <a className="web-link" href={__PROJECT_REPOSITORY__} target="_blank">here</a>
                    </label>
                    <br/>
                    <label className="shifted-footer-text">
                        Project last updated: {__BUILD_DATE__}
                    </label>
                </div>
            </div>
        )
}